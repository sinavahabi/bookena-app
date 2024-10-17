// const connection = require('./connection');

// const data = [
//   {
//     "title": "Romeo and Juliet",
//     "author": "William Shakespeare",
//     "genre": "رمان",
//     "publishedDate": "1597",
//     "pages": 480,
//     "price": "85,000",
//     "image": "https://www.uploadina.com/3ff7e7382b9eb517/romeo-and-juliet.jpg",
//     "productLink": "https://www.uploadina.com/e01abba3a92f1141/newvariorumediti01shak.pdf",
//     "about": "Romeo and Juliet is a tragedy written by William Shakespeare early in his career about two young Italian star-crossed lovers whose deaths ultimately reconcile their feuding families. It was among Shakespeare's most popular plays during his lifetime and, along with Hamlet, is one of his most frequently performed plays. Today, the title characters are regarded as archetypal young lovers."
//   },
//   {
//     "title": "Alice's Adventures in Wonderland",
//     "author": "Lewis Carroll",
//     "genre": "رمان",
//     "publishedDate": "1865",
//     "pages": 151,
//     "price": "49,000",
//     "image": "https://www.uploadina.com/6d8a352758986c25/alice-in-wonderland.jpg",
//     "productLink": "https://www.uploadina.com/9f08ce47381d5ce1/alicesadventures0000unse_v7d2.pdf",
//     "about": "Alice's Adventures in Wonderland (commonly Alice in Wonderland) is an 1865 English children's novel by Lewis Carroll. A young girl named Alice falls through a rabbit hole into a fantasy world of anthropomorphic creatures. It is seen as an example of the literary nonsense genre. One of the best-known works of Victorian literature, its narrative, structure, characters and imagery have had huge influence on popular culture and literature, especially in the fantasy genre."
//   },
//   {
//     "title": "Hamlet, nesikh Denmar",
//     "author": "William Shakespeare",
//     "genre": "رمان",
//     "publishedDate": "1603",
//     "pages": 269,
//     "price": "70,000",
//     "image": "https://www.uploadina.com/e7ec5c7fbc3e5806/hamlet.jpg",
//     "productLink": "https://www.uploadina.com/9f0fa3832f291329/hamlenesikhdenma00shakuoft.pdf",
//     "about": "In this quintessential Shakespeare tragedy, a young prince's halting pursuit of revenge for the murder of his father unfolds in a series of highly charged confrontations that have held audiences spellbound for nearly four centuries. Those fateful exchanges, and the anguished soliloquies that precede and follow them, probe depths of human feeling rarely sounded in any art. The title role of Hamlet, perhaps the most demanding in all of Western drama, has provided generations of leading actors their greatest challenge. Yet all the roles in this towering drama are superbly delineated, and each of the key scenes offers actors a rare opportunity to create theatrical magic. As if further evidence of Shakespeare's genius were needed, Hamlet is a unique pleasure to read as well as to see and hear performed. The full text of this extraordinary drama is reprinted here from an authoritative British edition complete with illuminating footnotes."
//   },
//   {
//     "title": "How to win friends and influence people",
//     "author": "Dale Carnegie",
//     "genre": "خودسازی",
//     "publishedDate": "1913",
//     "pages": 254,
//     "price": "120,000",
//     "image": "https://www.uploadina.com/72e6878f1f1fbc72/dale-carnegie.jpg",
//     "productLink": "https://www.uploadina.com/f95f0e464557fb5c/bwb_KS-365-216.pdf",
//     "about": "\"How to Win Friends and Influence People\" by Dale Carnegie is a timeless classic in the realm of self-help and interpersonal communication. At its core, the book offers valuable insights and practical advice on how to improve your relationships, both personal and professional"
//   },
//   {
//     "title": "Macbeth",
//     "author": "William Shakespeare",
//     "genre": "رمان",
//     "publishedDate": "1508",
//     "pages": 137,
//     "price": "41,000",
//     "image": "https://www.uploadina.com/f9f9c637eada1c73/macbeth.jpg",
//     "productLink": "https://www.uploadina.com/84a2e295ad9f7fd7/macbeth.pdf",
//     "about": "The play concerns a trusted general who secretly lusts for power. Encouraged by the prophecies of three witches and urged on by his ambitious wife Macbeth commits regicide. Left fearful and superstitious by this desperate act he is driven to a spiralling course of murder and outrage, almost inevitably culminating in his own death. One of Shakespeare’s most popular tragedies, Macbeth is ostensibly based on the Scottish king although the story represented in the play bears no relation to historical fact as the true King Macbeth was well respected by his contemporaries. This book includes the hero Macbeth becoming more and more evil after he gets told his \"destiny\" by the witches and becomes greedy with power."
//   },
//   {
//     "title": "The Adventures of Huckleberry Finn",
//     "author": "Mark Twain",
//     "genre": "رمان",
//     "publishedDate": "1953",
//     "pages": 374,
//     "price": "55,000",
//     "image": "https://www.uploadina.com/4fbb24313e7be07e/mark-twain.jpg",
//     "productLink": "https://www.uploadina.com/797405ffd9b3c1e5/adventuresofhuck0000mark_f4w4.pdf",
//     "about": "Adventures of Huckleberry Finn or as it is known in more recent editions, The Adventures of Huckleberry Finn, is a novel by American author Mark Twain, which was first published in the United Kingdom in December 1884 and in the United States in February 1885."
//   },
//   {
//     "title": "The Secret Science Behind Miracles",
//     "author": "Max Freedom Long",
//     "genre": "خودسازی",
//     "publishedDate": "1984",
//     "pages": 174,
//     "price": "64,000",
//     "image": "https://www.uploadina.com/b8c77214c49745b8/max-freedom.jpg",
//     "productLink": "https://www.uploadina.com/2ab39aa6ed980ae7/max-freedom-long_secret-science-behind-miracles.pdf",
//     "about": "The Secret Science Behind Miracles is a book by New Age author Max Freedom Long, first published in 1948. Purported to be a book about the religious beliefs and practices of the ancient Hawaiian kahunas, Long apparently never spoke to any of the ceremonial people whilst he was working in Hawaii as a teacher. After leaving the country, convinced that he would never learn these secrets, he woke one day with a revelation that the secrets were encoded into the Hawaiian language itself. He called the religious system he developed from this revelation 'Huna' (the Hawaiian word for secret), and wrote his first book in 1936 to chronicle his beliefs. However, it is worth noting, that contemporary scholars consider the system to be his invention, designed through a mixture of a variety of spiritual practices from various cultures, with roots in New Thought and Theosophy, rather than in traditional Hawaiian beliefs."
//   },
//   {
//     "title": "The Cyclops",
//     "author": "Euripides",
//     "genre": "رمان",
//     "publishedDate": "1913",
//     "pages": 21,
//     "price": "29,000",
//     "image": "https://www.uploadina.com/aa22547cfde5e574/cyclops.jpg",
//     "productLink": "https://www.uploadina.com/2ada20ae9f48f060/cyclops.pdf",
//     "about": "The Cyclops is an Ancient Greek satyr play by Euripides, the only complete satyr play that has survived. It is a comical burlesque-like play on a story that occurs in book nine of Homer's Odyssey. Odysseus has lost his way on the voyage home from the Trojan War. He and his hungry crew make a stop in Sicily at Mount Aetna, which is inhabited by Cyclopes. They come upon the Satyrs and their father Silenus, who have been separated from their god Dionysus and enslaved by a Cyclops."
//   },
//   {
//     "title": "On the Heavens",
//     "author": "Aristotle",
//     "genre": "علمی",
//     "publishedDate": "1922",
//     "pages": 117,
//     "price": "150,000",
//     "image": "https://www.uploadina.com/eb0919fa0d5ba67f/heavens.jpg",
//     "productLink": "https://www.uploadina.com/d1266ca7e9b5807f/on-the-heavens.pdf",
//     "about": "On the Heavens is Aristotle's chief cosmological treatise: written in 350 BC it contains his astronomical theory and his ideas on the concrete workings of the terrestrial world. This work is significant as one of the defining pillars of the Aristotelian worldview, a school of philosophy that dominated intellectual thinking for almost two millennia. Similarly, this work and others by Aristotle were important seminal works by which much of scholasticism was derived."
//   },
//   {
//     "title": "The Art of Money Getting",
//     "author": "P. T. Barnum",
//     "genre": "خودسازی",
//     "publishedDate": "1880",
//     "pages": 33,
//     "price": "22,000",
//     "image": "https://www.uploadina.com/3e9f7e211c5f2758/barnum.jpg",
//     "productLink": "https://www.uploadina.com/5cb0c8e5420ea39b/p-t-barnum_art-of-money-getting.pdf",
//     "about": "The Art of Money Getting, or, Golden Rules for Making Money, by American showman and businessman P. T. Barnum was first published in 1880. It is a short booklet that contains Barnum's advice for achieving success and wealth, written later in his life. Best known for founding the Barnum & Bailey Circus, the author was also a shrewd businessman and a philanthropist."
//   }
// ];

// data.forEach((item, index) => {
//   const keys = Object.keys(item);
//   const values = Object.values(item);
//   const placeholders = keys.map(() => '?').join(',');  // SQL placeholders for values

//   // Create the query string
//   const query = `INSERT INTO tblproducts (${keys.join(',')}) VALUES (${placeholders})`;
//   console.log(query);

//   // Execute the query with parameterized values
//   connection.query(query, values, (err, results) => {
//     if (err) {
//       console.error(`Failed to insert row: ${index + 1} `, err);
//     } else {
//       console.log(`Successfully inserted ${index + 1} row`);
//     }
//   });
// });

// // Create the query string
// // const query = `INSERT INTO tblproducts (${keys.join(',')}) VALUES (${placeholders})`;

// // connection.query(query, values, (err, results) => {
// //     if (err) {
// //         console.error(`Failed to insert row: ${index + 1} `, err);
// //     } else {
// //         console.log(`Successfully inserted ${index + 1} row`);
// //     }
// // });

