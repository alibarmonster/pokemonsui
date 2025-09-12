export const PACKAGE_ID = process.env.NEXT_PUBLIC_PACKAGE_ID;
export const MODULE_NAME = process.env.NEXT_PUBLIC_MODULE_NAME;
export const REGISTRY_OBJECT_ID = process.env.NEXT_PUBLIC_REGISTRY_OBJECT_ID;

export const isContractConfigured = (): boolean => {
  return !!(PACKAGE_ID && REGISTRY_OBJECT_ID);
};
