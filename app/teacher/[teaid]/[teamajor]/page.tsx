export default async function Page({ params }: { params: { teaid: string, teamajor: string } }) {
  const {teaid, teamajor} = await params;
  return (
    <div>
      <h1>SAU Teacher</h1>
      <hr />
      Teacher ID: {teaid}
      <br />
      Major: {teamajor}
      <hr />
      <h1>Hi! Hi! Hi!</h1>
    </div>
  );
}
