const controlType = (name) => name

export const ControlType = {
  ResponsiveImage: controlType('ResponsiveImage'),
  Array: controlType('Array'),
  Object: controlType('Object'),
  String: controlType('String'),
  Enum: controlType('Enum'),
  Link: controlType('Link'),
  Boolean: controlType('Boolean'),
  Transition: controlType('Transition'),
  Number: controlType('Number'),
  Color: controlType('Color'),
  Font: controlType('Font'),
  Padding: controlType('Padding'),
  BorderRadius: controlType('BorderRadius'),
  EventHandler: controlType('EventHandler'),
}

export function addPropertyControls() {}

export function useIsStaticRenderer() {
  return false
}
