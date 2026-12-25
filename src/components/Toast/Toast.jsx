import React, { useEffect } from "react";
import "./Toast.css";

const VISIBLE_FOR = 3000;

const Toast = ({ toast, onDismiss }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onDismiss, VISIBLE_FOR);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  // The status region stays on the page so screen readers announce each new message
  return (
    <div className="toast-region" role="status">
      {toast && (
        <div key={toast.id} className="toast-message">
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default Toast;
