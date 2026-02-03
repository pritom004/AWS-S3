import { onSubmit } from "./actions";

export default function Home() {
  return (
   <div>
    <form action={onSubmit}>
      <input type="file" name="file"/>
      <button type="submit">
        Upload
      </button>
    </form>
   </div>
  );
}
