import mongoose from "mongoose";

// FOR EVENT DYNAMIC FORM ANSWERS
const DynamicFormAnswerSchema = new mongoose.Schema(
  {
    id: { type: String }, // DynamicRegForm id is STRING
    label: String,
    type: String,
    required: Boolean,
    value: mongoose.Schema.Types.Mixed,
    fileUrl: String,
    minLength: Number,
    maxLength: Number,
    minSelected: Number,
    maxSelected: Number,
  },
  { _id: false },
);

const AdditionalAnswerSchema = new mongoose.Schema(
  {
    id: Number,
    label: String,
    type: String,
    value: mongoose.Schema.Types.Mixed,
    fileUrl: String,
  },
  { _id: false },
);

const EventRegistrationSchema = new mongoose.Schema(
  {
    eventAdminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    sponsorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Sponsor',
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    registrationSlabId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'RegistrationSlab',
    },
    prefix: {
      type: String,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
    },
    gender: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
    },
    mobile: {
      type: String,
      match: [/^\d{5,15}$/, "Mobile number must be between 5 and 15 digits"],
      trim: true,
    },
    cardProfileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CardProfile',
      required: [true, 'Card Profile is required'],
    },
    cardProfileUpdated: {
      type: Boolean,
      default: false,
    },
    designation: {
      type: String,
      trim: true,
    },
    affiliation: {
      type: String,
      trim: true,
    },
    country: {
      type: String,
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
    state: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    pincode: {
      type: String,
      trim: true,
    },
    mciNumber: {
      type: String,
    },
    mciState: {
      type: String,
    },
    department: {
      type: String,
    },
    alternateEmail: {
      type: String,
    },
    alternateMobile: {
      type: String,
    },
    // (FOR EVENT DYNAMIC FORM)
    dynamicFormAnswers: {
      type: [DynamicFormAnswerSchema],
      default: [],
    },
    additionalAnswers: {
      type: [AdditionalAnswerSchema],
      default: [],
    },
    // this field store only, when event admin add accompany
    amount: {
      type: Number,
      min: [0, 'Amount must be a positive number'],
    },
    spotRegistration: {
      type: Boolean,
      default: false,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    regNum: {
      type: String,
      trim: true,
    },
    regNumGenerated: {
      type: Boolean,
      default: false,
    },
    isSuspended: {
      type: Boolean,
      required: true,
      default: false,
    },

    publicToken: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },

    registrationType: {
      type: String,
      enum: [
        'Online Registration',
        'Offline Registration',
        'Sponsor Registration',
        'On-Spot Registration',
      ],
      default: 'Online Registration',
    },
    registrationSuccessEmailSentByAdmin: {
      type: Boolean,
      default: false,
    },
    registrationSuccessEmailSentAt: {
      type: Date,
    },

    // =====================================
    // WhatsApp Registration Notification
    // =====================================
    whatsappRegistrationSent: {
      type: Boolean,
      default: false,
    },

    whatsappRegistrationSentAt: {
      type: Date,
    },

    whatsappRegistrationStatus: {
      type: String,
      enum: ['pending', 'sent', 'failed'],
      default: 'pending',
    },

    whatsappRegistrationError: {
      type: String,
    },

    // =====================================
    // WhatsApp Bulk Notification Tracking
    // =====================================
    whatsappBulkSent: {
      type: Boolean,
      default: false,
    },

    whatsappBulkSentAt: {
      type: Date,
    },
  },
  { timestamps: true },
)

EventRegistrationSchema.index(
  { eventId: 1, regNum: 1 },
  { unique: true, sparse: true },
);

// Optimizes getAllUsers: find each user's earliest registration
EventRegistrationSchema.index(
  { userId: 1, createdAt: 1 },
  { name: "userId_1_createdAt_1" },
);

// Add compound index
EventRegistrationSchema.index({
  eventId: 1,
  isPaid: 1,
});

// Avoid model overwrite during hot-reload
export default mongoose.models.EventRegistration ||
  mongoose.model("EventRegistration", EventRegistrationSchema);
