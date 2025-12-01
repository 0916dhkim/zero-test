import { ANYONE_CAN_DO_ANYTHING, definePermissions } from "@rocicorp/zero";
import { schema, Schema } from "@zero-test/drizzle/zero-schema.gen";
export {
  schema,
  type Schema,
  builder,
} from "@zero-test/drizzle/zero-schema.gen";

export const permissions = definePermissions<unknown, Schema>(schema, () => ({
  messageTable: ANYONE_CAN_DO_ANYTHING,
}));
