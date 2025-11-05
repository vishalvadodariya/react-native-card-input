import {
  StyleProp,
  TextStyle,
  ViewStyle,
  ImageSourcePropType,
} from 'react-native';

// Card Types
export type CardType =
  | 'visa'
  | 'mastercard'
  | 'amex'
  | 'discover'
  | 'jcb'
  | 'diners'
  | 'unionpay'
  | 'unknown';

// Credit Card Data Interface
export interface CreditCardData {
  number: string;
  expiry: string;
  cvc: string;
  name?: string;
  zipCode?: string;
}

// Card Type Configuration
export interface CardTypeConfig {
  type: CardType;
  pattern: RegExp;
  format: RegExp;
  length: number[];
  cvcLength: number;
  luhn: boolean;
  displayName: string;
  color: string;
}

// Validation Result
export interface ValidationResult {
  isValid: boolean;
  errors: {
    number?: string;
    expiry?: string;
    cvc?: string;
    name?: string;
    zipCode?: string;
  };
}

// Input Field Props
export interface InputFieldProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: StyleProp<TextStyle>;
  inputStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  error?: string;
  testID?: string;
  autoComplete?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  maxLength?: number;
  secureTextEntry?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  editable?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  textContentType?: string;
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';
  onSubmitEditing?: () => void;
  blurOnSubmit?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  textAlign?: 'left' | 'center' | 'right';
  textAlignVertical?: 'auto' | 'top' | 'bottom' | 'center';
  underlineColorAndroid?: string;
  selectionColor?: string;
  placeholderTextColor?: string;
  clearButtonMode?: 'never' | 'while-editing' | 'unless-editing' | 'always';
  clearTextOnFocus?: boolean;
  enablesReturnKeyAutomatically?: boolean;
  keyboardAppearance?: 'default' | 'light' | 'dark';
  onKeyPress?: (event: any) => void;
  onSelectionChange?: (event: any) => void;
  onTextInput?: (event: any) => void;
  onScroll?: (event: any) => void;
  onContentSizeChange?: (event: any) => void;
  onEndEditing?: (event: any) => void;
  onChange?: (event: any) => void;
  onLayout?: (event: any) => void;
  onAccessibilityAction?: (event: any) => void;
  accessibilityActions?: any[];
  accessibilityElementsHidden?: boolean;
  accessibilityHint?: string;
  accessibilityIgnoresInvertColors?: boolean;
  accessibilityLabel?: string;
  accessibilityLiveRegion?: 'none' | 'polite' | 'assertive';
  accessibilityRole?:
    | 'none'
    | 'button'
    | 'link'
    | 'search'
    | 'image'
    | 'keyboardkey'
    | 'text'
    | 'adjustable'
    | 'imagebutton'
    | 'header'
    | 'summary'
    | 'alert'
    | 'checkbox'
    | 'combobox'
    | 'menu'
    | 'menubar'
    | 'menuitem'
    | 'progressbar'
    | 'radio'
    | 'radiogroup'
    | 'scrollbar'
    | 'spinbutton'
    | 'switch'
    | 'tab'
    | 'tablist'
    | 'timer'
    | 'toolbar';
  accessibilityState?: any;
  accessibilityValue?: any;
  accessibilityViewIsModal?: boolean;
  accessible?: boolean;
  importantForAccessibility?: 'auto' | 'yes' | 'no' | 'no-hide-descendants';
  nativeID?: string;
  pointerEvents?: 'box-none' | 'none' | 'box-only' | 'auto';
  removeClippedSubviews?: boolean;
  renderToHardwareTextureAndroid?: boolean;
  shouldRasterizeIOS?: boolean;
  collapsable?: boolean;
  needsOffscreenAlphaCompositing?: boolean;
}

// Card Preview Props
export interface CardPreviewProps {
  cardData: CreditCardData;
  cardType: CardType;
  style?: StyleProp<ViewStyle>;
  cardStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  showBack?: boolean;
  flipped?: boolean;
  onFlip?: () => void;
  testID?: string;
  // New props for logos and backgrounds
  showCompanyLogo?: boolean;
  customBackgroundImage?: ImageSourcePropType;
  useDefaultBackground?: boolean;
  enableAnimations?: boolean;
  animationDuration?: number;
}

// Main Credit Card Input Props
export interface CreditCardInputProps {
  // Data
  value?: CreditCardData;
  onChange: (data: CreditCardData) => void;
  onValid?: (isValid: boolean, validation: ValidationResult) => void;

  // UI Configuration
  showCardPreview?: boolean;
  showCardType?: boolean;
  showZipCode?: boolean;
  showCardholderName?: boolean;

  // Styling
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  inputContainerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  labelStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;

  // Labels and Placeholders
  labels?: {
    number?: string;
    expiry?: string;
    cvc?: string;
    name?: string;
    zipCode?: string;
  };
  placeholders?: {
    number?: string;
    expiry?: string;
    cvc?: string;
    name?: string;
    zipCode?: string;
  };

  // Validation
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  customValidation?: {
    number?: (value: string) => string | undefined;
    expiry?: (value: string) => string | undefined;
    cvc?: (value: string, cardType: CardType) => string | undefined;
    name?: (value: string) => string | undefined;
    zipCode?: (value: string) => string | undefined;
  };

  // Behavior
  autoFocus?: boolean;
  focusOnMount?: boolean;
  blurOnSubmit?: boolean;
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';

  // Accessibility
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;

  // Card Preview
  cardPreviewProps?: Partial<CardPreviewProps>;

  // Theme
  theme?: 'light' | 'dark' | 'auto';
  colors?: {
    primary?: string;
    secondary?: string;
    background?: string;
    surface?: string;
    text?: string;
    textSecondary?: string;
    border?: string;
    error?: string;
    success?: string;
    warning?: string;
    info?: string;
  };

  // Icons and Images
  cardTypeIcons?: {
    [key in CardType]?: ImageSourcePropType;
  };
  companyLogos?: {
    [key in CardType]?: ImageSourcePropType;
  };
  defaultBackgroundImage?: ImageSourcePropType;
  customBackgroundImage?: ImageSourcePropType;

  // Callbacks
  onFocus?: (field: keyof CreditCardData) => void;
  onBlur?: (field: keyof CreditCardData) => void;
  onCardTypeChange?: (cardType: CardType) => void;
  onValidationChange?: (validation: ValidationResult) => void;
}

// Hook Return Types
export interface UseCardValidationReturn {
  isValid: boolean;
  errors: ValidationResult['errors'];
  validate: () => ValidationResult;
  validateField: (
    field: keyof CreditCardData,
    value: string
  ) => string | undefined;
}

export interface UseCardFormattingReturn {
  formatCardNumber: (number: string, cardType: CardType) => string;
  formatExpiry: (expiry: string) => string;
  formatCVC: (cvc: string, cardType: CardType) => string;
  unformatCardNumber: (number: string) => string;
  unformatExpiry: (expiry: string) => string;
}

export interface UseCardTypeReturn {
  cardType: CardType;
  cardTypeConfig: CardTypeConfig | null;
  detectCardType: (number: string) => CardType;
  getCardTypeConfig: (type: CardType) => CardTypeConfig | null;
}

// Theme Types
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
    info: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    fontSize: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
    };
    fontWeight: {
      normal:
        | 'normal'
        | 'bold'
        | '100'
        | '200'
        | '300'
        | '400'
        | '500'
        | '600'
        | '700'
        | '800'
        | '900';
      medium:
        | 'normal'
        | 'bold'
        | '100'
        | '200'
        | '300'
        | '400'
        | '500'
        | '600'
        | '700'
        | '800'
        | '900';
      bold:
        | 'normal'
        | 'bold'
        | '100'
        | '200'
        | '300'
        | '400'
        | '500'
        | '600'
        | '700'
        | '800'
        | '900';
    };
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
  };
}

// All types are already exported above
