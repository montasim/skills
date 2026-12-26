import { forwardRef } from "react"
import type { ForwardRefExoticComponent, RefAttributes } from "react"
import HugeWarningCircleIcon from "@hugeicons/core-free-icons/AlertCircleIcon"
import HugeArrowDownIcon from "@hugeicons/core-free-icons/ArrowDown02Icon"
import HugeArrowLeftIcon from "@hugeicons/core-free-icons/ArrowLeft02Icon"
import HugeArrowRightIcon from "@hugeicons/core-free-icons/ArrowRight02Icon"
import HugeXIcon from "@hugeicons/core-free-icons/Cancel01Icon"
import HugeCheckIcon from "@hugeicons/core-free-icons/CheckIcon"
import HugeCoffeeIcon from "@hugeicons/core-free-icons/Coffee02Icon"
import HugeCommandIcon from "@hugeicons/core-free-icons/CommandIcon"
import HugeFileDocIcon from "@hugeicons/core-free-icons/FileTextIcon"
import HugeGithubLogoIcon from "@hugeicons/core-free-icons/Github01Icon"
import HugeLibraryIcon from "@hugeicons/core-free-icons/LibraryBigIcon"
import HugeMenuIcon from "@hugeicons/core-free-icons/Menu01Icon"
import HugeMoonIcon from "@hugeicons/core-free-icons/Moon02Icon"
import HugePackageCheckIcon from "@hugeicons/core-free-icons/PackageCheckIcon"
import HugeRefreshIcon from "@hugeicons/core-free-icons/RefreshCwIcon"
import HugeSearchIcon from "@hugeicons/core-free-icons/Search01Icon"
import HugeSearchXIcon from "@hugeicons/core-free-icons/SearchXIcon"
import HugeShieldCheckIcon from "@hugeicons/core-free-icons/ShieldCheckIcon"
import HugeSunIcon from "@hugeicons/core-free-icons/Sun03Icon"
import { HugeiconsIcon } from "@hugeicons/react"
import type { HugeiconsIconProps, IconSvgElement } from "@hugeicons/react"

export type IconProps = Omit<HugeiconsIconProps, "altIcon" | "icon">
export type Icon = ForwardRefExoticComponent<
  IconProps & RefAttributes<SVGSVGElement>
>

function createIcon(icon: IconSvgElement, displayName: string): Icon {
  const Component = forwardRef<SVGSVGElement, IconProps>(function AppIcon(
    { strokeWidth = 1.5, ...props },
    ref
  ) {
    return (
      <HugeiconsIcon
        ref={ref}
        icon={icon}
        strokeWidth={strokeWidth}
        focusable="false"
        aria-hidden={props["aria-label"] ? undefined : true}
        {...props}
      />
    )
  })

  Component.displayName = displayName
  return Component
}

export const ArrowDownIcon = createIcon(HugeArrowDownIcon, "ArrowDownIcon")
export const ArrowLeftIcon = createIcon(HugeArrowLeftIcon, "ArrowLeftIcon")
export const ArrowRightIcon = createIcon(HugeArrowRightIcon, "ArrowRightIcon")
export const CheckIcon = createIcon(HugeCheckIcon, "CheckIcon")
export const CoffeeIcon = createIcon(HugeCoffeeIcon, "CoffeeIcon")
export const CommandIcon = createIcon(HugeCommandIcon, "CommandIcon")
export const ExternalLinkIcon = createIcon(
  HugeArrowRightIcon,
  "ExternalLinkIcon"
)
export const FileDocIcon = createIcon(HugeFileDocIcon, "FileDocIcon")
export const GithubLogoIcon = createIcon(HugeGithubLogoIcon, "GithubLogoIcon")
export const LibraryIcon = createIcon(HugeLibraryIcon, "LibraryIcon")
export const MenuIcon = createIcon(HugeMenuIcon, "MenuIcon")
export const MoonIcon = createIcon(HugeMoonIcon, "MoonIcon")
export const PackageCheckIcon = createIcon(
  HugePackageCheckIcon,
  "PackageCheckIcon"
)
export const RefreshIcon = createIcon(HugeRefreshIcon, "RefreshIcon")
export const SearchIcon = createIcon(HugeSearchIcon, "SearchIcon")
export const SearchXIcon = createIcon(HugeSearchXIcon, "SearchXIcon")
export const ShieldCheckIcon = createIcon(
  HugeShieldCheckIcon,
  "ShieldCheckIcon"
)
export const SunIcon = createIcon(HugeSunIcon, "SunIcon")
export const WarningCircleIcon = createIcon(
  HugeWarningCircleIcon,
  "WarningCircleIcon"
)
export const XIcon = createIcon(HugeXIcon, "XIcon")
