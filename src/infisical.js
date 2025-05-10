const { InfisicalSDK } = require('@infisical/sdk');
//export INFISICAL_TOKEN=$(infisical login --method=universal-auth --client-id=<identity-client-id> --client-secret=<identity-client-secret> --silent --plain) # --plain flag will output only the token, so it can be fed to an environment variable. --silent will disable any update messages.
const ConnectInfisical = async () => {
  const client = new InfisicalSDK({
    siteUrl: 'https://app.infisical.com', // Optional, defaults to https://app.infisical.com
  });
  // Authenticate with Infisical
  await client.auth().universalAuth.login({
    clientId: '65919904-f158-4581-9f18-0f1845a24662',
    clientSecret: '202a0377fd13bd1d3c79287fc4271034d87cb166b3d61196f39dbd03ec4b9de5',
  });
  // eslint-disable-next-line no-return-await
  const allSecrets = await client.secrets().listSecrets({
    environment: 'dev', // stg, dev, prod, or custom environment slugs
    projectId: '8c685adc-756b-4fc1-9c08-1c5916e6449a',
  });
  allSecrets.secrets.forEach((secret) => {
    process.env[secret.secretKey] = secret.secretValue;
  });
  return allSecrets;
};

module.exports = { ConnectInfisical };
//export INFISICAL_TOKEN=$(infisical login --method=universal-auth --client-id="65919904-f158-4581-9f18-0f1845a24662" --client-secret='202a0377fd13bd1d3c79287fc4271034d87cb166b3d61196f39dbd03ec4b9de5' --silent --plain)
//infisical export --projectId=8c685adc-756b-4fc1-9c08-1c5916e6449a --format=dotenv-export > .env
//for i in $(infisical export --projectId=8c685adc-756b-4fc1-9c08-1c5916e6449a); do     echo $i; done
