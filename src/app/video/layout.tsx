import Protected from "@/src/components/protected/Protected";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <Protected>{children}</Protected>
      {/* {children} */}
    </div>
  );
};

export default layout;
