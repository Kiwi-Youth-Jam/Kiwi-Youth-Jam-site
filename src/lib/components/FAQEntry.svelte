<script lang="ts">
    const { title, content } = $props();
</script>

<details class="bg-(--color-primary) dark:bg-(--color-primary-dark) full-w p-3 rounded-3xl">
    <summary>{ title }</summary>
    <p>{ content }</p>
</details>