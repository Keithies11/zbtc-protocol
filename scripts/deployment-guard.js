export function validateDeploymentEnvironment(networkName, env = process.env) {
  if (!["baseSepolia", "baseMainnet"].includes(networkName)) {
    throw new Error("Refusing deployment: select baseSepolia or baseMainnet explicitly.");
  }
  if (networkName === "baseMainnet" && env.CONFIRM_MAINNET_DEPLOY !== "YES") {
    throw new Error("Refusing Base Mainnet deployment: set CONFIRM_MAINNET_DEPLOY=YES only after reviewing the parameters.");
  }
  if (networkName === "baseMainnet" && env.CONFIRM_NEW_TOKEN !== "DEPLOY_NEW_TOKEN_NO_UPGRADE") {
    throw new Error("Refusing deployment: this creates a separate token, NOT an upgrade or balance migration. After separate approval, set CONFIRM_NEW_TOKEN=DEPLOY_NEW_TOKEN_NO_UPGRADE.");
  }
  if (networkName === "baseMainnet" && !env.FOUNDER_WALLET_ADDRESS) {
    throw new Error("Mainnet deployment requires an explicit FOUNDER_WALLET_ADDRESS; refusing the default founder.");
  }
}
