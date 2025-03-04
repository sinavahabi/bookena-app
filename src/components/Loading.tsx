import React from "react";
import { Modal } from "@mui/material";

export function MainLoading({ loader }) {
  return (
    <Modal open={loader}>
      <section
        className="absolute top-[50%] left-[50%] w-40 h-40 border-none flex justify-center items-center rounded-md bg-transparent outline-none"
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <div className="main-loader">
        </div>
      </section>
    </Modal>
  );
}

export function CircularLoading({ isDark }) {
  return (
    <svg className="spinner" viewBox="0 0 50 50">
      <circle className={`${isDark ? 'path-dark' : 'path'}`} cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
    </svg>
  );
}
