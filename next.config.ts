import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  images:{
    remotePatterns:[
      {
        protocol:'https',
        hostname:'res.cloudinary.com',
        port:''
      },
      {
        protocol:'https',
        hostname:'media.geeksforgeeks.org',
        port:''
      },
      {
        protocol:'https',
        hostname:'imgs.search.brave.com',
        port:''
      },
      {
        protocol:'https',
        hostname:'s3.amazonaws.com',
        port:''
      },
      {
        protocol:'https',
        hostname:'gemini.google.com',
        port:''
      },
      {
        protocol:'https',
        hostname:'i.ibb.co.com',
        port:''
      }
    ]
  }
};

export default nextConfig;
