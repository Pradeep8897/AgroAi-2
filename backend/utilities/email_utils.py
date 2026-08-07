import logging


def send_otp_email(email, code):
    logging.getLogger('email_utils').info('Sending OTP email to %s: %s', email, code)
    return True


def send_reset_password_email(email, code):
    logging.getLogger('email_utils').info('Sending password reset email to %s: %s', email, code)
    return True
