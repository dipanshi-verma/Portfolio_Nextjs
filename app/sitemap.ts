import type {MetadataRoute} from 'next';
import {projects} from '@/data/portfolio';
export default function sitemap():MetadataRoute.Sitemap {const base='https://portfolio-beryl-nine-92.vercel.app';return [{url:base},...projects.map(p=>({url:`${base}/work/${p.slug}`}))]}
