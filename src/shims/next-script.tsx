import React, { useEffect } from "react";

type ScriptProps = {
  id?: string;
  src?: string;
  strategy?: string;
  children?: string;
  dangerouslySetInnerHTML?: { __html: string };
};

export default function Script({ id, src, children, dangerouslySetInnerHTML }: ScriptProps) {
  useEffect(() => {
    if (id && document.getElementById(id)) return;
    const script = document.createElement("script");
    if (id) script.id = id;
    if (src) script.src = src;
    if (dangerouslySetInnerHTML) script.innerHTML = dangerouslySetInnerHTML.__html;
    else if (children) script.innerHTML = children;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, [id, src, children, dangerouslySetInnerHTML]);

  return null;
}
