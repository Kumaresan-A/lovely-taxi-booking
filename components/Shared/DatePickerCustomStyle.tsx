// Custom styles for the date picker
export const DATE_PICKER_CUSTOM_STYLE = `
  .react-datepicker-wrapper {
    width: 100%;
  }
  .react-datepicker__input-container {
    width: 100%;
  }
  .react-datepicker-popper {
    z-index: 50;
  }
  .react-datepicker {
    font-family: inherit;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    background-color: white;
  }
  .react-datepicker__header {
    background-color: #f8f9fa;
    border-bottom: 1px solid #e2e8f0;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    padding-top: 8px;
  }
  .react-datepicker__month {
    margin: 0.4rem;
  }
  .react-datepicker__day-name {
    color: #64748b;
    font-weight: 500;
    width: 2rem;
    line-height: 2rem;
    margin: 0.2rem;
  }
  .react-datepicker__day {
    width: 2rem;
    line-height: 2rem;
    margin: 0.2rem;
    border-radius: 4px;
    color: #1e293b;
  }
  .react-datepicker__day:hover {
    background-color: #f1f5f9;
  }
  .react-datepicker__day--selected,
  .react-datepicker__day--keyboard-selected {
    background-color: #000 !important;
    color: white !important;
    font-weight: 600;
  }
  .react-datepicker__day--outside-month {
    color: #94a3b8;
  }
  .react-datepicker__triangle {
    display: none;
  }
  .react-datepicker__month-dropdown,
  .react-datepicker__year-dropdown {
    background-color: white;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }
  .react-datepicker__month-option,
  .react-datepicker__year-option {
    padding: 0.5rem 1rem;
  }
  .react-datepicker__month-option:hover,
  .react-datepicker__year-option:hover {
    background-color: #f1f5f9;
  }

  @media (max-width: 639px) {
    .react-datepicker-popper {
      position: fixed !important;
      top: 50% !important;
      left: 50% !important;
      transform: translate(-50%, -50%) !important;
      z-index: 9999;
    }
    .mobile-calendar {
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
    }
    /* Mobile backdrop */
    .mobile-calendar-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 9998;
    }
  }
`;
