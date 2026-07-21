// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

// استدعاء الكود الآمن لإنشاء العملات من مكتبة OpenZeppelin
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

// اسم العقد الخاص بك
contract MyToken is ERC20 {
    
    // هذه الدالة تعمل مرة واحدة فقط عند رفع العقد للبلوكشين
    constructor() ERC20("Youssef Token", "YTK") {
        
        // هنا نقوم بـ "طباعة" مليون عملة وإرسالها لحسابك (حساب من ينشر العقد)
        // نضرب في 10 أس 18 لأن البلوكشين لا يفهم الكسور، فيتعامل مع الأصفار
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }
}