document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault(); // পেজ রিফ্রেশ হওয়া বন্ধ করবে

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');

    // এখানে একটি সাধারণ কন্ডিশন (আপনি চাইলে এটি পরিবর্তন করতে পারেন)
    if (email !== "" && password !== "") {
        message.textContent = "Login Successful! Redirecting...";
        message.style.color = "green";

        // ১.৫ সেকেন্ড পর আপনার মেইন ওয়েবসাইটে নিয়ে যাবে
        setTimeout(function() {
            window.location.href = "me.html"; // এখানে আপনার মেইন ফাইলের নাম দিন
        }, 1500);
    } else {
        message.textContent = "Please enter valid credentials.";
        message.style.color = "red";
    }
});