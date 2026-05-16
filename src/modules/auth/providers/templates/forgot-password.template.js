function forgotPasswordTemplate(resetLink) {
  return `
    <div style="font-family: Arial, sans-serif;">
      <h2>Password recovery</h2>

      <p>
        Click the link below to reset your password:
      </p>

      <a href="${resetLink}">
        Reset password
      </a>

      <p>
        This link expires in 15 minutes.
      </p>

      <p>
        If you did not request this, ignore this email.
      </p>
    </div>
  `;
}

module.exports = {
  forgotPasswordTemplate,
};
