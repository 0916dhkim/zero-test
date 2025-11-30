import { useQuery, useZero } from "@rocicorp/zero/react";
import { messagesQuery } from "@zero-test/zero/queries";
import { useState } from "react";
import { clientZero } from "./client-zero";

export const App = () => {
  const [messages] = useQuery(messagesQuery());
  const [body, setBody] = useState("");

  return (
    <div>
      {messages.map((message) => (
        <div key={message.id}>{message.body}</div>
      ))}
      <div>
        <input
          type="text"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <button
          onClick={() => {
            clientZero.mutate.message.insert({ body });
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};
