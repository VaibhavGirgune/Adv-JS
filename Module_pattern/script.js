// Module Pattern
// The Module Pattern in JavaScript is a design pattern
//  used to hide private variables and functions and expose only the public methods.
// 👉 In simple words:
// Some things stay private, and only selected things are public.

let bank = (function () {

    let bankbalance = 10000;

    function checkBalance() {
        console.log(bankbalance);
    }

    function setBalance(val) {
        bankbalance = val;
    }

    function withdraw(valu) {
        if (valu < bankbalance) {
            bankbalance = bankbalance - valu;
            console.log("Withdrawal successful" + bankbalance);
        }
    }

    return {
        checkBalance,
        setBalance,
        withdraw,
    }
})();

bank.withdraw(5000);

