import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const DeployModule = buildModule("DeployModule", (m) => {
  // 1. نشر عملة Youssef Token أولاً
  const myToken = m.contract("MyToken");

  // 2. نشر عقد الـ Swap وتمرير عملتك له كـ Argument لكي يتعرف عليها
  const simpleSwap = m.contract("SimpleSwap", [myToken]);

  return { myToken, simpleSwap };
});

export default DeployModule;