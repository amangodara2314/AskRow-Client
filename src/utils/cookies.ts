import Cookies from "js-cookie";

const setCookie = (
  name: string,
  value: string,
  expires: number = 7,
  path: string = "/",
) => {
  Cookies.set(name, value, { expires: expires, path: path });
};

const getCookie = (name: string) => {
  return Cookies.get(name);
};

const removeCookie = (name: string, path: string = "/") => {
  Cookies.remove(name, { path: path });
};

export { setCookie, getCookie, removeCookie };
