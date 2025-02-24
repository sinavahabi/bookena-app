import axios from "axios";
import { conf } from "../config/config";

export const instance = axios.create({
  baseURL: conf.baseApiPath
});

export default instance;