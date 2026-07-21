import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const MyTokenModule = buildModule("MyTokenModule", (m) => {
  // هنا نخبر البرنامج أن يقوم بنشر عقد MyToken الذي كتبته
  const myToken = m.contract("MyToken");

  return { myToken };
});

export default MyTokenModule;