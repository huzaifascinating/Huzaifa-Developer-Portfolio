import axios from 'axios';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Create and configure Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, 
  auth: {
    user: process.env.EMAIL_ADDRESS,
    pass: process.env.GMAIL_PASSKEY,
  },
});

// HTML email template
// Enhanced HTML email template
const generateEmailTemplate = (name, email, userMessage) => `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f6f9fc; padding: 30px; color: #333;">
    <div style="max-width: 620px; margin: auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #6a11cb, #2575fc); padding: 20px 30px; text-align: center; color: #fff;">
        <h2 style="margin: 0; font-size: 24px; font-weight: 600;">📩 New Message Received</h2>
      </div>

      <!-- Body -->
      <div style="padding: 25px 30px;">
        <p style="font-size: 16px; margin-bottom: 10px;">Hey there 👋,</p>
        <p style="font-size: 15px; color: #555;">You’ve received a new message through your website contact form. Here are the details:</p>
        
        <div style="margin-top: 20px; background: #f9fafc; border: 1px solid #e1e5ee; border-radius: 8px; padding: 15px 20px;">
          <p style="margin: 5px 0;"><strong style="color: #333;">👤 Name:</strong> ${name}</p>
          <p style="margin: 5px 0;"><strong style="color: #333;">📧 Email:</strong> ${email}</p>
        </div>

        <div style="margin-top: 20px;">
          <p style="font-weight: 600; color: #444;">💬 Message:</p>
          <blockquote style="margin: 0; padding: 15px 20px; background: #eef4ff; border-left: 4px solid #2575fc; border-radius: 6px; color: #333; font-style: italic;">
            ${userMessage}
          </blockquote>
        </div>

        <p style="margin-top: 25px; font-size: 13px; color: #999; text-align: center;">
          You can reply directly to this email to respond to the sender.
        </p>
      </div>

      <!-- Footer -->
      <div style="background: #f1f3f7; padding: 15px; text-align: center; font-size: 12px; color: #777;">
        ✉️ This notification was sent automatically by your website’s contact form.
      </div>
    </div>
  </div>
`;


// Helper function to send an email via Nodemailer
async function sendEmail(payload, message) {
  const { name, email, message: userMessage } = payload;
  
  const mailOptions = {
    from: "Portfolio", 
    to: 'huzaifasidd2@gmail.com', 
    subject: `New Message From ${name}`, 
    text: message, 
    html: generateEmailTemplate(name, email, userMessage), 
    replyTo: email, 
  };
  
  try {
    console.log('Attempting to send email...');
    console.log('Mail options:', { ...mailOptions, text: '[MESSAGE CONTENT]' });
    
    const result = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', result.messageId);
    return true;
  } catch (error) {
    console.error('Error while sending email:', error);
    console.error('Error details:', {
      code: error.code,
      command: error.command,
      response: error.response,
      message: error.message
    });
    return false;
  }
};

export async function POST(request) {
  try {
    const payload = await request.json();
    const { name, email, message: userMessage } = payload;

    console.log('Received payload:', { name, email, message: userMessage });

    // Validate input
    if (!name || !email || !userMessage) {
      return NextResponse.json({
        success: false,
        message: 'All fields are required.',
      }, { status: 400 });
    }

    const message = `New message from ${name}\n\nEmail: ${email}\n\nMessage:\n\n${userMessage}\n\n`;

    // Test email connection first
    try {
      console.log('Testing email connection...');
      await transporter.verify();
      console.log('Email connection verified successfully');
    } catch (verifyError) {
      console.error('Email connection failed:', verifyError);
      return NextResponse.json({
        success: false,
        message: 'Email service not available. Please try again later.',
        error: process.env.NODE_ENV === 'development' ? verifyError.message : undefined
      }, { status: 500 });
    }

    // Send email
    const emailSuccess = await sendEmail(payload, message);

    if (emailSuccess) {
      return NextResponse.json({
        success: true,
        message: 'Message sent successfully!',
      }, { status: 200 });
    }

    return NextResponse.json({
      success: false,
      message: 'Failed to send message.',
    }, { status: 500 });
  } catch (error) {
    console.error('API Error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    return NextResponse.json({
      success: false,
      message: 'Server error occurred.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
};