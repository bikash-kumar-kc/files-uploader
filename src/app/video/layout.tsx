import Protected from "@/src/components/protected/Protected";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <Protected>{children}</Protected>
    </div>
  );
};

export default layout;
