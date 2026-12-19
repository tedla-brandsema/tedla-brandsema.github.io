source "https://rubygems.org"

# GitHub Pages builds the site with its own gems and ignores this file; these
# are for local builds. The github-pages gem itself can't be used here: it pulls
# in commonmarker 0.23, which doesn't support Ruby 4. Pins match github-pages,
# see https://pages.github.com/versions/
gem "jekyll", "3.10.0"
gem "kramdown", "2.4.0"
gem "kramdown-parser-gfm", "1.1.0"
gem "liquid", "4.0.4"
gem "rouge", "3.30.0"

group :jekyll_plugins do
  gem "jekyll-feed", "0.18.0"
  gem "jekyll-redirect-from", "0.17.0"
  gem "jekyll-sitemap", "1.4.0"
end

# Needed by Jekyll 3.10 but no longer bundled with Ruby.
gem "base64"
gem "bigdecimal"
