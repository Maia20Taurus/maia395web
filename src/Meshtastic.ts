import * as z from "zod";

export const MeshMessageSchema = z.object({
  nodeID: z.string(), // 9 chars
  rxTimestamp: z.coerce.number(), // unix timestamp
  message: z.string(), // up to 200 bytes
});
export type MeshMessage = z.infer<typeof MeshMessageSchema>;

export const NodeInfoSchema = z.object({
  nodeID: z.string(), // 9 chars
  shortname: z.string().max(4), // up to 4 chars
  longname: z.string().max(36), // up to 36 chars
});
export type NodeInfo = z.infer<typeof NodeInfoSchema>;
