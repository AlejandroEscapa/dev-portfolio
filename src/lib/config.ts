import config from '../../portfolio.config.json';

export interface PortfolioConfig {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  features?: { terminalCursor?: boolean };
}

export const portfolioConfig: PortfolioConfig = config as PortfolioConfig;
