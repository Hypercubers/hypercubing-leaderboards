#[allow(clippy::unwrap_used)]
fn main() {
    vergen_git2::Emitter::default()
        .add_instructions(&vergen_git2::Git2::builder().sha(false).build())
        .unwrap()
        .emit()
        .unwrap();
}
