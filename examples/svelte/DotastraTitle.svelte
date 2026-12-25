<script>
  import "@johnmorrisdotca/dotastra";

  let { title, line } = $props();
</script>

<h1>{title}</h1>
<p>{line}</p>

<style>
  h1,
  p {
    font-family: "Dotastra Nova", sans-serif;
    font-weight: 700;
    font-synthesis: none;
  }

  p {
    font-family: "Dotastra Roma", sans-serif;
    font-weight: 400;
  }
</style>
