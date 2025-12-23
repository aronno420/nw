document.getElementById('signup-form').addEventListener('submit', function(event) {
    event.preventDefault(); // ফর্মের ডিফল্ট সাবমিশন বন্ধ রাখবে

    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const message = document.getElementById('message');

    if (password !== confirmPassword) {
        message.textContent = "পাসওয়ার্ড মিলছে না!";
        message.style.color = "red";
    } else {
        // সফলভাবে সাইন আপ হলে লগইন পেজে নিয়ে যাবে
        message.textContent = "সাইন আপ সফল হয়েছে! লগইন পেজে নিয়ে যাওয়া হচ্ছে...";
        message.style.color = "green";

        // ২ সেকেন্ড পর লগইন পেজে পাঠাবে (যাতে ইউজার মেসেজটি দেখতে পায়)
        setTimeout(function() {
            window.location.href = "login.html"; // এখানে আপনার লগইন ফাইলের নাম দিন
        }, 2000);
    }
});