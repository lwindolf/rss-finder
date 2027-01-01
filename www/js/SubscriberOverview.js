// vim: set ts=4 sw=4:

// Simple view where the user can select all available feed discovery types.
// Servers as start page for the user.

import { SubscriberList } from "./SubscriberList.js";
import { SubscriberView } from "./SubscriberView.js";
import * as r from "./helpers/render.js";

export class SubscriberOverview {
	static catalogs = [
		{ name: 'Wander', url: 'https://susam.net/wander/', favicon: 'susam.net.png', description: 'Wander through the internet based on personal suggestions' },
		{ name: 'OOH Directory', url: 'https://ooh.directory/', favicon: 'ooh.directory.png', description: 'Catalog of 2400 blogs' },
		{ name: 'Atlasflux', url: 'https://atlasflux.saynete.net/', favicon: 'atlasflux.png', description: 'Atlas des flux - Annuaire RSS' },
		{ name: 'Indieblog', url: 'https://indieblog.page/', favicon: 'indieblog.page.svg', description: 'Discover random indie blogs' },
		{ name: 'Kagi Smallweb', url: 'https://kagi.com/smallweb/', favicon: 'kagi.com.png', description: 'Random smallweb blog posts' },
		{ name: 'Bubbles', url: 'https://bubbles.town/', favicon: 'bubbles.town.png', description: 'Discover popular indieweb blog posts' },
		{ name: 'ComicCaster', url: 'https://comiccaster.xyz', favicon: 'comiccaster.xyz.svg', description: 'Feed generator and catalog for many English comics' }
	];

	constructor(el) {
		this.#render(el);

		el.addEventListener("click", (event) => {
			const div = event.target.closest(".subscriber");
			if (div) {
				event.preventDefault();
				new SubscriberView(el, div.dataset.name);
			}
		});

		document.addEventListener('rss-finder-back', () => {
			this.#render(el);
		});
	}

	async #render(el) {
		r.renderElement(el, r.template(`
			{{#compare settings.show-title "==" "true"}}
			<h1>Discover Feeds</h1>
			{{/compare}}

			<div class='subscriberList'>
				{{#each subscribers}}
					<a name='{{name}}'>
						<div class='subscriber block' data-name='{{name}}'>
							<img src='{{../settings.base-path}}/icons/{{favicon}}'/>
							<div class='subscriberTitle'>{{name}}</div>
						</div>
					</a>
				{{/each}}
			</div>

			<h2>Catalogs</h2>

			<p>You do not know what you are searching for and want to explore new good content? Try those smallweb catalogs:</p>

			<div class='subscriberList'>
				{{#each catalogs}}
					<a href='{{url}}' target='_blank' rel='noopener' title='{{description}}'>
						<div class='catalog block'>
							<img src='{{../settings.base-path}}/icons/{{favicon}}'/>
							<div class='subscriberTitle'>{{name}}</div>
						</div>
					</a>
				{{/each}}
			</div>
		`), {
			subscribers: SubscriberList.getAll(),
			catalogs: SubscriberOverview.catalogs,
			settings: window.RssFinder.settings
		});
	}
}
