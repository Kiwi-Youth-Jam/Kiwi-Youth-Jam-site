<script lang="ts">
    const { title, content } = $props();
</script>

<details class="bg-(--color-primary) dark:bg-(--color-primary-dark) full-w mx-[10vw] min-[768px]:mx-[20vw] min-[1100px]:mx-[25vw] p-3 rounded-3xl">
    <summary>{ title }</summary>
    <p>{ content }</p>
</details>