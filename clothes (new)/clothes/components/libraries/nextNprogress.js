'use client';

import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';

export default function NextNprogress  ({ children }){
  return (
    <>
      {children}
      <ProgressBar
        height="5px"
        color="#eacfa5"
        options={{ showSpinner: true }}
        shallowRouting
      />
    </>
  );
};