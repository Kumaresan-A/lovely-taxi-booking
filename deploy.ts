import { execSync } from 'child_process';

const deploy = async () => {
  try {
    // Build the application
    console.log('Building application...');
    execSync('npm run build', { stdio: 'inherit' });

    // Analyze the bundle (optional)
    console.log('Analyzing bundle size...');
    execSync('ANALYZE=true npm run build', { stdio: 'inherit' });

    // Deploy to your chosen platform
    // Example for Vercel (replace with your actual deployment platform)
    console.log('Starting deployment...');
    execSync('vercel --prod', { stdio: 'inherit' });

    console.log('Deployment completed successfully!');
  } catch (error) {
    console.error('Deployment failed:', error);
    process.exit(1);
  }
};

deploy();
