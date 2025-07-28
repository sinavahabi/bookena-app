#!/bin/bash
set -e  # Exit on error

# Define configurable variables
APP_DIR="/root/bookena-app"
WWW_DIR="/var/www/bookena-web-app"
DOMAIN="bookena.ir"
WWW_DOMAIN="www.bookena.ir"
BACKEND_PROXY_URL="http://localhost:6991"
NVM_VERSION="v0.40.3"
NGINX_CONFIG="/etc/nginx/sites-available/bookena"  # Updated to avoid overwriting default; matches backend pattern

# Function to check if a package is installed
is_installed() {
    dpkg -l | grep -q "$1"
}

# Function to install NVM if not present
install_nvm() {
    if [ ! -d "$HOME/.nvm" ]; then
        echo "Installing NVM..."
        curl -o- "https://raw.githubusercontent.com/nvm-sh/nvm/$NVM_VERSION/install.sh" | bash
        export NVM_DIR="$HOME/.nvm"
        [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
    else
        echo "NVM already installed."
        export NVM_DIR="$HOME/.nvm"
        [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
    fi
}

# Function to install Node.js LTS if not present
install_node() {
    nvm --version > /dev/null 2>&1 || { echo "NVM not sourced correctly."; exit 1; }
    if ! nvm ls --no-colors | grep -q "lts/*"; then
        echo "Installing Node.js LTS..."
        nvm install --lts
        nvm use --lts
    else
        echo "Node.js LTS already installed."
        nvm use --lts
    fi
    node --version
    npm --version
}

# Step 1: Update server packages
echo "Updating server packages..."
sudo apt update -y
sudo apt upgrade -y

# Step 2: Install NVM and Node.js
install_nvm
install_node

# Step 3: Create www directory if not exists
if [ ! -d "$WWW_DIR" ]; then
    echo "Creating www directory: $WWW_DIR"
    sudo mkdir -p "$WWW_DIR"
else
    echo "WWW directory $WWW_DIR already exists."
fi

# Step 4: Build the front-end application
echo "Building front-end application..."
cd "$APP_DIR" || exit 1

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing npm dependencies..."
    npm install
fi

npm run build

# Copy build files
sudo cp -r "$APP_DIR/dist/." "$WWW_DIR/"

# Step 5: Install Certbot if not installed
if ! is_installed "certbot"; then
    echo "Installing Certbot..."
    sudo apt install certbot python3-certbot-nginx -y
fi

# Step 6: Obtain SSL certificate if not present
CERT_PATH="/etc/letsencrypt/live/$DOMAIN/fullchain.pem"
if [ ! -f "$CERT_PATH" ]; then
    echo "Obtaining SSL certificate for $DOMAIN and $WWW_DOMAIN..."
    # Prompt for valid email
    read -p "Enter a valid email address for Certbot registration: " CERT_EMAIL
    if [ -z "$CERT_EMAIL" ]; then
        echo "Error: Email is required for Certbot."
        exit 1
    fi
    sudo certbot --nginx -d "$DOMAIN" -d "$WWW_DOMAIN" --agree-tos --email "$CERT_EMAIL"  # Interactive mode
else
    echo "SSL certificate already exists."
fi

# Step 7: Create/Update Nginx config
echo "Updating Nginx config..."
cat <<EOF | sudo tee "$NGINX_CONFIG"
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN $WWW_DOMAIN;

    root $WWW_DIR;
    index index.html index.htm;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    location /api/v1/ {
        proxy_pass $BACKEND_PROXY_URL/api/v1/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    location /uploads/ {
        proxy_pass $BACKEND_PROXY_URL/uploads/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}

server {
    client_max_body_size 20M;
    listen [::]:443 ssl ipv6only=on;  # managed by Certbot
    listen 443 ssl;                  # managed by Certbot
    server_name $DOMAIN $WWW_DOMAIN;

    ssl_certificate /etc/letsencrypt/live/$DOMAIN/fullchain.pem;  # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/$DOMAIN/privkey.pem;  # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf;                   # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;                     # managed by Certbot

    root $WWW_DIR;
    index index.html;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    location /api/v1/ {
        proxy_pass $BACKEND_PROXY_URL/api/v1/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    location /uploads/ {
        proxy_pass $BACKEND_PROXY_URL/uploads/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}

server {
    if (\$host = $DOMAIN) {
        return 301 https://\$host\$request_uri;
    }  # managed by Certbot

    listen 80;
    listen [::]:80;
    server_name $DOMAIN $WWW_DOMAIN;
    return 301 https://\$host\$request_uri;  # Updated to redirect to HTTPS instead of 404
}
EOF

# Symlink to sites-enabled if not already
if [ ! -L "/etc/nginx/sites-enabled/bookena" ]; then
    sudo ln -s "$NGINX_CONFIG" /etc/nginx/sites-enabled/
fi

# Optional: Disable default site to avoid conflicts
sudo rm -f /etc/nginx/sites-enabled/default

# Test and restart Nginx
sudo nginx -t
sudo systemctl restart nginx
sudo systemctl enable nginx

# No need for daemon-reload unless adding services

echo "Setup complete! Your front-end app should be serving at https://$DOMAIN"
echo "Verify SSL: https://$DOMAIN"
echo "API proxy: https://$DOMAIN/api/v1/ (should route to backend)"