# Stripe Payment Modal

A beautiful, feature-rich Stripe payment modal component for React with Mantine UI.

## Features

- 🎨 **Beautiful UI**: Modern design with gradients, animations, and smooth transitions
- 🔒 **Secure**: Built with Stripe's secure payment processing
- 📱 **Responsive**: Works perfectly on all device sizes
- 🌙 **Dark Mode**: Full dark mode support
- ⚡ **Multi-step**: 3-step checkout process (Billing → Payment → Confirmation)
- 🎯 **Accessible**: WCAG compliant with proper ARIA labels
- 🌍 **International**: Support for multiple currencies and countries
- 📊 **Progress Tracking**: Visual progress indicator
- 🎭 **Animations**: Smooth Framer Motion animations

## Installation

The required packages are already installed:

```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

## Setup

1. **Environment Variables**: Add your Stripe publishable key to your `.env` file:

```env
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
```

2. **Backend Integration**: You'll need to implement the backend payment processing. The frontend creates a payment method and sends it to your backend to create a payment intent.

## Usage

### Basic Usage

```tsx
import React, { useState } from "react";
import StripePaymentModal from "./src/Pages/StripePayment";

const App = () => {
  const [modalOpened, setModalOpened] = useState(false);

  const planDetails = {
    name: "Premium Plan",
    price: 299,
    currency: "GBP",
    duration: "12 months",
    features: [
      "Access to all courses",
      "Live tutoring sessions",
      "Certificate upon completion",
      "24/7 support",
    ],
    originalPrice: 399,
    discount: 25,
  };

  const customerInfo = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+44 7849 389090",
  };

  return (
    <div>
      <button onClick={() => setModalOpened(true)}>Purchase Plan</button>

      <StripePaymentModal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        planDetails={planDetails}
        customerInfo={customerInfo}
      />
    </div>
  );
};
```

### Advanced Usage with Custom Plan Selection

```tsx
import React, { useState } from "react";
import StripePaymentModal from "./src/Pages/StripePayment";

const plans = [
  {
    name: "Basic Plan",
    price: 99,
    currency: "GBP",
    duration: "3 months",
    features: ["Access to 10 courses", "Basic support"],
    originalPrice: 129,
    discount: 23,
  },
  {
    name: "Premium Plan",
    price: 299,
    currency: "GBP",
    duration: "12 months",
    features: ["Access to all courses", "Live tutoring", "24/7 support"],
    originalPrice: 399,
    discount: 25,
  },
];

const App = () => {
  const [modalOpened, setModalOpened] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setModalOpened(true);
  };

  return (
    <div>
      {plans.map((plan) => (
        <div key={plan.name}>
          <h3>{plan.name}</h3>
          <p>
            {plan.currency} {plan.price}
          </p>
          <button onClick={() => handlePlanSelect(plan)}>Select Plan</button>
        </div>
      ))}

      <StripePaymentModal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        planDetails={selectedPlan}
        customerInfo={{
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+44 7849 389090",
        }}
      />
    </div>
  );
};
```

## Props

### StripePaymentModal Props

| Prop           | Type           | Required | Default          | Description                          |
| -------------- | -------------- | -------- | ---------------- | ------------------------------------ |
| `opened`       | `boolean`      | ✅       | -                | Controls modal visibility            |
| `onClose`      | `() => void`   | ✅       | -                | Function called when modal is closed |
| `planDetails`  | `PlanDetails`  | ❌       | Default plan     | Plan information to display          |
| `customerInfo` | `CustomerInfo` | ❌       | Default customer | Pre-filled customer information      |

### PlanDetails Interface

```tsx
interface PlanDetails {
  name: string;
  price: number;
  currency: string;
  duration: string;
  features: string[];
  originalPrice?: number;
  discount?: number;
}
```

### CustomerInfo Interface

```tsx
interface CustomerInfo {
  name: string;
  email: string;
  phone?: string;
}
```

## Backend Integration

The component creates a payment method using Stripe. You'll need to send this to your backend to complete the payment:

```tsx
// In your payment handler
const handleSubmit = async (event) => {
  event.preventDefault();

  const { error, paymentMethod } = await stripe.createPaymentMethod({
    type: "card",
    card: cardElement,
    billing_details: {
      name: `${billingInfo.firstName} ${billingInfo.lastName}`,
      email: billingInfo.email,
      phone: billingInfo.phone,
      address: {
        line1: billingInfo.address,
        city: billingInfo.city,
        country: billingInfo.country,
        postal_code: billingInfo.postalCode,
      },
    },
  });

  if (error) {
    // Handle error
    return;
  }

  // Send paymentMethod.id to your backend
  const response = await fetch("/api/create-payment-intent", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      paymentMethodId: paymentMethod.id,
      amount: planDetails.price,
      currency: planDetails.currency,
    }),
  });

  const result = await response.json();

  if (result.success) {
    // Payment successful
    onSuccess();
  } else {
    // Payment failed
    onError(result.error);
  }
};
```

## Styling

The component uses SCSS for styling and includes:

- **Gradients**: Beautiful gradient backgrounds and buttons
- **Animations**: Smooth transitions and hover effects
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Full dark mode support
- **Custom Components**: Styled form elements and cards

### Customization

You can customize the styling by modifying the SCSS files:

- `styles.scss`: Main modal styles
- `demo.scss`: Demo component styles

## Security Features

- **SSL Encryption**: All payment data is encrypted
- **PCI Compliance**: Stripe handles PCI compliance
- **Tokenization**: Card data is tokenized, never stored
- **Secure Elements**: Uses Stripe's secure card elements

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Dependencies

- React 18+
- Mantine UI 7+
- Stripe.js
- Framer Motion
- React i18next

## Demo

Check out the `demo.tsx` file for a complete example of how to use the component with multiple plan options.

## License

MIT License - feel free to use this component in your projects!
