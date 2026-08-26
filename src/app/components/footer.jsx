'use client'

import GitHubButton from 'react-github-btn';

export default function Footer() {

  return (
    <footer className="bg-background py-6 px-6 mt-12 border-t">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">

        <div className="text-sm text-muted-foreground mb-4 md:mb-0">
          © {new Date().getFullYear()} AlgoLens
        </div>

        <div className="flex flex-wrap justify-center gap-2">

          <GitHubButton
            href="https://github.com/Saloni0206"
            data-show-count="true"
            data-size="large"
            aria-label="Follow Saloni0206 on GitHub"
          >
            Follow @Saloni0206
          </GitHubButton>

          <GitHubButton
            href="https://github.com/Saloni0206/AlgoLens"
            data-icon="octicon-star"
            data-size="large"
            data-show-count="true"
            aria-label="Star Saloni0206/AlgoLens on GitHub"
          >
            Star
          </GitHubButton>

          <GitHubButton
            href="https://github.com/Saloni0206/AlgoLens/fork"
            data-icon="octicon-repo-forked"
            data-size="large"
            data-show-count="true"
            aria-label="Fork Saloni0206/AlgoLens on GitHub"
          >
            Fork
          </GitHubButton>

          <div>
            <img
              src="https://visitor-badge.laobi.icu/badge?page_id=Saloni0206.AlgoLens"
              alt="Visitors"
            />
          </div>

        </div>
      </div>
    </footer>
  )
}