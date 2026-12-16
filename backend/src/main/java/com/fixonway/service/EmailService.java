package com.fixonway.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendOtp(String email, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("FixOnWay - Email Verification");
        message.setText(
                "Hello,\n\n" +
                        "Your FixOnWay verification OTP is: " + otp +
                        "\n\nThis OTP expires in 5 minutes." +
                        "\nDo not share this OTP with anyone."
        );
        mailSender.send(message);
    }

    public void sendPasswordResetOtp(String email, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("FixOnWay - Password Reset");
        message.setText(
                "Hello,\n\n" +
                        "Your FixOnWay password reset OTP is: " + otp +
                        "\n\nThis OTP expires in 5 minutes." +
                        "\nIf you did not request a password reset, please ignore this email." +
                        "\nDo not share this OTP with anyone."
        );
        mailSender.send(message);
    }
}