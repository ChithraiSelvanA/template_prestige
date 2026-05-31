import React from 'react';

export default function Link({ href, children, ...props }: any) {
  // If the link is clicked, we intercept it during demo mode inside renderer,
  // but let's make it standard:
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
