export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export const PROCESS_DATA: ProcessStep[] = [
  {
    step: "01",
    title: "SHARE",
    subtitle: "Send details",
    description: "Send your drawing, sample or details."
  },
  {
    step: "02",
    title: "PLAN",
    subtitle: "Requirement review",
    description: "We understand the size and work needed."
  },
  {
    step: "03",
    title: "PROGRAM",
    subtitle: "CNC program setup",
    description: "We prepare the program for our CNC machine."
  },
  {
    step: "04",
    title: "MAKE AND CHECK",
    subtitle: "CNC production",
    description: "We make the nuts or parts on our CNC and check the finished result."
  }
];
