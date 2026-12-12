declare module 'astro:env/client' {
	export const API_URL: string | undefined;	
}declare module 'astro:env/server' {
	export const PORT: number;	
	export const API_SECRET: string;	
}