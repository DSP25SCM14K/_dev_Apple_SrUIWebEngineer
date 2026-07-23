import type {NextConfig} from "next";
const repo="/_dev_Apple_SrUIWebEngineer";
const pages=process.env.GITHUB_ACTIONS==="true";
const nextConfig:NextConfig={output:"export",images:{unoptimized:true},trailingSlash:true,basePath:pages?repo:"",assetPrefix:pages?repo:""};
export default nextConfig;
