#!/usr/bin/env bash
# Prints the cbascara usage summary at session start (SessionStart hook).
# Output is JSON with a systemMessage field, displayed to the user in the UI.

read -r -d '' MESSAGE <<'EOF'
cbascara — Marketing site for Cynthia Bascara, speech & language therapist

WHAT IT IS
An Eleventy static site for cbascaraspeechtherapy.com. It presents Cynthia's speech and language therapy services, background, and contact details. Nunjucks templates in src/pages, content in src/_data, and styles authored in Sass (src/sass) compiled with PostCSS.

WORKFLOW
1. Edit content and templates under src/ (pages, _data, _includes, sass).
2. Serve locally with live reload: npm start (runs Eleventy --serve plus Sass watch).
3. Build the production site to _site/: npm run build.
EOF

jq -nc --arg m "$MESSAGE" '{systemMessage: $m}'
