const key = 'student-avatar:v1'

// The storage boundary can later be replaced by an LMS-backed repository.
export const localProgressStorage = {
  load() {
    return JSON.parse(localStorage.getItem(key))
  },
  save(progress) {
    localStorage.setItem(key, JSON.stringify(progress))
  },
}
