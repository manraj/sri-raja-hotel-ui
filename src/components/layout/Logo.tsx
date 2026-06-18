import { APP_NAME } from '../../constants'
import { LOGO_SIZE, LOGO_SRC } from '../../constants/assets'

type LogoProps = {
  showName?: boolean
}

export function Logo({ showName = true }: LogoProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <img
        src={LOGO_SRC}
        alt={`${APP_NAME} logo`}
        width={LOGO_SIZE}
        height={LOGO_SIZE}
        className="h-10 w-10 shrink-0 rounded-lg object-contain sm:h-12 sm:w-12"
      />
      {showName && (
        <span className="truncate text-base font-semibold text-text-primary sm:text-lg">
          {APP_NAME}
        </span>
      )}
    </div>
  )
}
