const { ethers } = require("hardhat");

async function main() {
    // العناوين اللي ظهرت لك في البلوكشين
    const tokenAddress = "0x5fbdb2315678afecb367f032d93f642f64180aa3";
    const swapAddress = "0xe7f1725e7734ce288f8367e1bb143e90bb3f0512";

    // الاتصال بعقد العملة
    const token = await ethers.getContractAt("MyToken", tokenAddress);

    // تحويل 100,000 عملة (مع حساب الأصفار العشرية)
    const amount = ethers.parseUnits("100000", 18);
    
    console.log("جاري إرسال العملات إلى الصرافة...");
    const tx = await token.transfer(swapAddress, amount);
    await tx.wait(); // انتظار تأكيد المعاملة

    console.log("✅ تم تزويد الصرافة بـ 100,000 عملة بنجاح! الصرافة جاهزة للعمل.");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});