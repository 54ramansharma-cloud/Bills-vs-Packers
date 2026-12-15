'use client';

import React from 'react';

interface BannerAdUnitProps {
  adKey: string;
  width: number;
  height: number;
  src: string;
  title: string;
  lazy?: boolean;
}

export function BannerAdUnit({
  adKey,
  width,
  height,
  src,
  title,
  lazy = false,
}: BannerAdUnitProps) {
  const safeDoc = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; overflow: hidden; background: transparent; display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${adKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${src}"></script>
  </body>
</html>`;

  return (
    <iframe
      title={title}
      srcDoc={safeDoc}
      width={width}
      height={height}
      loading={lazy ? 'lazy' : 'eager'}
      scrolling="no"
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
      className="max-w-full border-0 overflow-hidden"
      style={{ width: `${width}px`, height: `${height}px` }}
    />
  );
}
