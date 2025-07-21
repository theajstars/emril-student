# PurchasePlan with Stripe Integration

This page has been updated to use Stripe for payment processing instead of Paystack.

## Features

- 🎨 **Beautiful Stripe Modal**: Modern payment interface with 3-step checkout
- 🔒 **Secure Payments**: Stripe handles all payment security
- 📱 **Responsive Design**: Works on all devices
- 🌙 **Dark Mode Support**: Full dark theme compatibility
- ⚡ **Real-time Validation**: Instant form validation
- 🎭 **Smooth Animations**: Framer Motion powered transitions

## Setup

### 1. Environment Variables

Add your Stripe publishable key to your `.env` file:

```env
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
```

### 2. Backend Integration

The frontend creates a payment method using Stripe. You'll need to implement the backend payment processing to:

1. Create a payment intent using the payment method ID
2. Confirm the payment
3. Update your database with the transaction

## How It Works

1. **User clicks "Purchase" button** → Opens Stripe payment modal
2. **User fills billing information** → Step 1 of the checkout process
3. **User enters payment details** → Step 2 with Stripe card element
4. **Payment is processed** → Stripe handles the payment securely
5. **Success callback** → Creates checkout and transaction records in your backend
6. **User is redirected** → To the courses page on successful payment

## Payment Flow

```mermaid
graph TD
    A[User clicks Purchase] --> B[Open Stripe Modal]
    B --> C[Fill Billing Info]
    C --> D[Enter Payment Details]
    D --> E[Process Payment]
    E --> F{Payment Success?}
    F -->|Yes| G[Create Checkout Record]
    G --> H[Create Transaction Record]
    H --> I[Show Success Message]
    I --> J[Redirect to Courses]
    F -->|No| K[Show Error Message]
    K --> L[Stay on Modal]
```

## Backend Requirements

Your backend should handle:

1. **Payment Intent Creation**: Using Stripe's API
2. **Payment Confirmation**: Confirming the payment with Stripe
3. **Database Updates**: Creating checkout and transaction records
4. **Error Handling**: Proper error responses

## Testing

For testing, use Stripe's test card numbers:

- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- **Insufficient Funds**: `4000 0000 0000 9995`

## Security

- All payment data is encrypted by Stripe
- Card details never touch your server
- PCI compliance handled by Stripe
- SSL encryption for all communications

## Customization

You can customize the payment modal by modifying:

- `src/Pages/StripePayment/index.tsx` - Main modal component
- `src/Pages/StripePayment/styles.scss` - Modal styling
- `src/Pages/PurchasePlan/index.tsx` - Integration logic

## Error Handling

The integration includes comprehensive error handling:

- Network errors
- Payment failures
- Invalid card details
- Insufficient funds
- User cancellations

## Support

For Stripe-related issues, refer to:

- [Stripe Documentation](https://stripe.com/docs)
- [Stripe React Components](https://stripe.com/docs/stripe-js/react)
- [Stripe Testing Guide](https://stripe.com/docs/testing)
