import axios from "axios";
import { conf } from "../conf/config";

export const instance = axios.create({
  baseURL: conf.baseApiPath,
  withCredentials: true,
});

export default instance;