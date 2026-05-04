import SVG from "react-inlinesvg";

// eslint-disable-next-line turbo/no-undeclared-env-vars
const vercelCommitHash = process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA;
const commitHash = vercelCommitHash ? `-${vercelCommitHash.slice(0, 7)}` : "";

// Use a same-origin relative URL so the sprite is reachable from the user's
// browser regardless of how the app is served (dev, Alloy preview proxy,
// production behind a CDN, etc.). An absolute URL based on
// NEXT_PUBLIC_WEBAPP_URL would point at the container's localhost when
// viewed through a proxy and the browser would never be able to fetch it.
export function IconSprites() {
  return (
    <SVG src={`/icons/sprite.svg?v=${process.env.NEXT_PUBLIC_CALCOM_VERSION}-${commitHash}`} />
  );
}

export default IconSprites;
