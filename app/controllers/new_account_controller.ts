import User from '#models/user'
import { signupValidator } from '#validators/user'
import mail from '@adonisjs/mail/services/main'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * NewAccountController handles user registration.
 * It provides methods for displaying the signup page and creating
 * new user accounts.
 */
export default class NewAccountController {
  /**
   * Display the signup page
   */
  async create({ view }: HttpContext) {

    return view.render('pages/auth/signup')
  }

  /**
   * Create a new user account and authenticate the user
   */
  async store({ request, response, auth }: HttpContext) {
    const payload = await request.validateUsing(signupValidator)
    const otp = Math.floor(Math.random()*600000);
    const user = await User.create({ ...payload, otp })


     await mail.send((message) => {
      message
        .to(user.email)
        .from('welcome@example.com')
        .subject('Confirm mail')
        .htmlView('emails/confirm_account_html', { otp })
    })
    response.redirect().toRoute('confirm')
  }
  async confirmOtp( { view }: HttpContext ){
    return view.render('pages/auth/confirm', { })
  }
}
