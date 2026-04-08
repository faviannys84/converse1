export function registerPEPPushHandler(): void;
/**
 * Given a message, extract emojis from it and use them to update the list of
 * popular emojis.
 * @param {import('../../plugins/reactions/utils.js').BaseMessage} message
 */
export function updatePopularEmojis(message: import("../../plugins/reactions/utils.js").BaseMessage): Promise<void>;
/**
 * @param {import('../../shared/types').MessageAttributes} attrs
 * @param {String} text
    */
export function parseMessage(attrs: import("../../shared/types").MessageAttributes, text: string): Promise<{
    is_only_emojis: boolean;
    encrypted?: {
        key?: string;
        prekey?: boolean;
        device_id: string;
        payload?: string;
    };
    is_encrypted: boolean;
    encryption_namespace: string;
    is_error: boolean;
    error: string;
    errors: {
        name: string;
        xmlns: string;
    }[];
    error_condition: string;
    error_text: string;
    error_type: string;
    body: string;
    chat_state: string;
    contact_jid: string;
    editable: boolean;
    edited: string;
    from: string;
    message?: string;
    fullname: string;
    is_archived: boolean;
    is_carbon: boolean;
    is_delayed: boolean;
    is_headline: boolean;
    is_markable: boolean;
    is_marker: boolean;
    is_spoiler: boolean;
    is_tombstone: boolean;
    is_unstyled: boolean;
    is_valid_receipt_request: boolean;
    marker: string;
    marker_id: string;
    msgid: string;
    nick: string;
    ogp_for_id?: string;
    oob_desc: string;
    oob_url: string;
    origin_id: string;
    plaintext: string;
    receipt_id: string;
    received: string;
    references: Array<import("../../shared/types").Reference>;
    replace_id: string;
    reply_to_id: string;
    reply_to: string;
    retracted: string;
    retracted_id: string;
    sender: "me" | "them";
    spoiler_hint: string;
    stanza_id: string;
    subject: string;
    thread: string;
    time: string;
    to: string;
    type: string;
}>;
//# sourceMappingURL=handlers.d.ts.map