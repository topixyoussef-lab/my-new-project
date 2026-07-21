// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

// استدعاء واجهة العملات لكي يتمكن العقد من التحدث مع عملتك
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract SimpleSwap {
    IERC20 public token;
    
    // تحديد سعر الصرف: 1 إيثريوم = 100 من عملتك
    uint256 public rate = 100; 

    // عند نشر العقد، نخبره بعنوان عملتك لكي يتعرف عليها
    constructor(address _tokenAddress) {
        token = IERC20(_tokenAddress);
    }

    // دالة الشراء: المستخدم يدفع ETH ويأخذ عملتك
    function buyTokens() public payable {
        uint256 tokenAmount = msg.value * rate;
        
        // التأكد من أن الصرافة تمتلك عملات كافية للبيع
        require(token.balanceOf(address(this)) >= tokenAmount, "Not enough tokens in the exchange");
        
        // تحويل العملات للمشتري
        token.transfer(msg.sender, tokenAmount);
    }

    // دالة البيع: المستخدم يرجع عملتك ويأخذ ETH
    function sellTokens(uint256 _amount) public {
        // التأكد من أن المستخدم يمتلك العملات التي يريد بيعها
        require(token.balanceOf(msg.sender) >= _amount, "You do not have enough tokens");
        
        uint256 ethAmount = _amount / rate;
        require(address(this).balance >= ethAmount, "Exchange does not have enough ETH");

        // استلام العملات من المستخدم (يجب أن يوافق المستخدم أولاً)
        token.transferFrom(msg.sender, address(this), _amount);
        
        // إرسال الـ ETH للمستخدم
        payable(msg.sender).transfer(ethAmount);
    }
}