import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Static adapter prerenders the whole site to plain HTML/CSS/JS for GitHub Pages.
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		// Empty base because the site is served from the root of a custom domain.
		// For a project page (user.github.io/repo) set BASE_PATH to "/repo".
		paths: {
			base: process.env.BASE_PATH || ''
		},
		prerender: {
			// The "Next Steps" nav item points to #updates, which doesn't exist yet.
			// Warn instead of failing the build so deploys still succeed.
			handleMissingId: 'warn'
		}
	}
};

export default config;
