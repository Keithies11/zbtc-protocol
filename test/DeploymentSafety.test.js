import { expect } from "chai";
import { validateDeploymentEnvironment } from "../scripts/deployment-guard.js";

describe("V2 deployment safety (no network or signing)", function () {
  function refuses(network, env, message) {
    expect(() => validateDeploymentEnvironment(network, env)).to.throw(message);
  }

  it("refuses unintended networks before touching a signer", async function () {
    refuses("hardhat", {}, "select baseSepolia or baseMainnet");
  });

  it("requires all mainnet acknowledgements and an explicit founder", async function () {
    refuses("baseMainnet", {}, "CONFIRM_MAINNET_DEPLOY");
    refuses("baseMainnet", { CONFIRM_MAINNET_DEPLOY: "YES" }, "separate token");
    refuses("baseMainnet", {
      CONFIRM_MAINNET_DEPLOY: "YES", CONFIRM_NEW_TOKEN: "DEPLOY_NEW_TOKEN_NO_UPGRADE",
    }, "explicit FOUNDER_WALLET_ADDRESS");
  });

  it("preserves Sepolia use and only reaches signing after complete mainnet approval", async function () {
    for (const [network, env] of [
      ["baseSepolia", {}],
      ["baseMainnet", {
        CONFIRM_MAINNET_DEPLOY: "YES", CONFIRM_NEW_TOKEN: "DEPLOY_NEW_TOKEN_NO_UPGRADE",
        FOUNDER_WALLET_ADDRESS: "0x0000000000000000000000000000000000000001",
      }],
    ]) {
      expect(() => validateDeploymentEnvironment(network, env)).not.to.throw();
    }
  });
});
